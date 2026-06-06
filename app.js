import {SUPABASE_URL, SUPABASE_KEY} from "./config.js";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const appContainer = document.getElementById('app');
const createForm = document.getElementById('new-destination-form');

// Create a new destination
createForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('new-name').value;
    const country = document.getElementById('new-country').value;
    const description = document.getElementById('new-desc').value;

    if (!name || !country) return alert("Name and Country are required");

    try {
        const {error} = await supabase.from('destinations').insert([{
            name, country, description
        }]);

        if (error) alert(error.message);

        alert(`Successfully created ${name}`);
        createForm.reset();
        loadDestinations()

    } catch (err) {
        alert('Failed to add: ' + err.message);
    }
});

// load list of destinations from database
async function loadDestinations() {
    appContainer.innerHTML = '<div class="loader">Loading...</div>';

    try {
        const {data, error} = await supabase
            .from('destinations')
            .select('*')
            .order('created_at', {ascending: true, desc: 'desc'});

        if (error) throw error;
        appContainer.innerHTML = '';

        if (!data || data.length === 0) {
            appContainer.innerHTML = '<p>No destinations found.</p>';
            return;
        }

        data.forEach((dest) => {
            const card = createDestinationCard(dest);
            appContainer.appendChild(card);
        });

    } catch (err) {
        appContainer.innerHTML = `<p style="color: red">Error loading Destinations. ${err.message}</p>`;
    }
}

function createDestinationCard(destination) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.id = `card-${destination.id}`;

    const imgUrl = destination.image_url || 'https://otylglyvsgxogbucnqyy.supabase.co/storage/v1/object/public/destinations/banner_mob.png';

    card.innerHTML = `
        <img src="${imgUrl}" alt="${destination.name}" id="img-${destination.id}">
        
        <div class="info-container" id="info-${destination.id}">
            <h3>${destination.name}, ${destination.country}</h3>
            <p>${destination.description || 'No description'}</p>
        </div>
        
        <div class="edit-container" id="edit-${destination.id}" style="display: none">
           <input type="text" class="edit-input" id="edit-name-${destination.id}" value="${destination.name}" placeholder="Name">
           <input type="text" class="edit-input" id="edit-country-${destination.id}" value="${destination.country}" placeholder="Country">
           <textarea class="edit-input" id="edit-desc-${destination.id}" placeholder="Description">${destination.description || ""}</textarea>
        </div> 
                        
        <div class="actions">
            <button class="btn-edit" onclick="window.toggleEditMode('${destination.id}')">Edit Info</button>
            
            <div id="save-actions-${destination.id}" style="display: none">
                <button class="btn-save" onclick="window.saveChanges('${destination.id}')">Save</button>
                <button class="btn-cancel" onclick="window.toggleEditMode('${destination.id}')">Cancel</button>
            </div>
        
            <input type="file" id="file-${destination.id}" accept="image/*" style="display: none">
            <label for="file-${destination.id}" class="btn-update" style="cursor: pointer; padding: 10px;">Change Image</label>
            
            <button class="btn-delete" onclick="window.deleteDestination('${destination.id}')">Delete</button>
            <span class="status" id="status-${destination.id}"></span>
        </div>
    `;

    const fileInput = card.querySelector(`#file-${destination.id}`);
    fileInput.addEventListener('change', () => updateImage(destination.id));

    return card;
}

window.toggleEditMode = function (destinationId) {
    const infoDiv = document.getElementById(`info-${destinationId}`);
    const editDiv = document.getElementById(`edit-${destinationId}`);
    const editBtn = document.querySelector(`#card-${destinationId} .btn-edit`);
    const saveActions = document.getElementById(`save-actions-${destinationId}`);

    if (editDiv.style.display === 'none') {
        infoDiv.style.display = 'none';
        editDiv.style.display = 'block';
        editBtn.style.display = 'none';
        saveActions.style.display = 'flex';
        saveActions.style.gap = '10px';
    }else{
        infoDiv.style.display = 'block';
        editDiv.style.display = 'none';
        editBtn.style.display = 'inline-block';
        saveActions.style.display = 'none';
    }
}

window.saveChanges = async function (destinationId){
    const name = document.getElementById(`edit-name-${destinationId}`).value;
    const country = document.getElementById(`edit-country-${destinationId}`).value;
    const description = document.getElementById(`edit-desc-${destinationId}`).value;
    const statusMessage = document.getElementById(`status-${destinationId}`);

    if (!name || !country) {
        alert(`Name and Country are required`);
        return;
    }

    try {
        statusMessage.textContent = 'Saving..';

        const { error } = await supabase.from('destinations').update({name, country, description}).eq('id', destinationId);

        if (error) alert(error.message);

        const infoDiv = document.getElementById(`info-${destinationId}`);
        infoDiv.innerHTML = `
            <h3>${name}, ${country}</h3>
            <p>${description || 'No description'}</p>
        `;

        window.toggleEditMode(destinationId);

        statusMessage.textContent = 'Saved!';
        setTimeout(() => statusMessage.style.display = 'none', 1500);

    }catch(err) {
        alert('Failed to save: ' + err.message);
        statusMessage.style.display = 'none'
    }
}

window.deleteDestination = async function (destinationId) {
    if (!confirm(`Are you sure you want to delete?`)) return;

    try{
        const {data} = await supabase.from('destinations').select('image_url').eq('id', destinationId).single();
        if (data?.image_url) {
            const pathParts = data.image_url.split('/storage/v1/object/public/');
            if (pathParts.length > 1) await supabase.storage.from('destinations').remove([pathParts[1]]);
        }

        const { error } = await supabase.from('destinations').delete().eq('id', destinationId);

        if (error) alert(error.message);
        loadDestinations()

    }catch(err) {
        alert('Failed to delete: ' + err.message);
    }
};

async function updateImage(destinationId) {
    const fileInput = document.getElementById(`file-${destinationId}`);
    const imgElement = document.getElementById(`img-${destinationId}`);
    const statusMessage = document.getElementById(`status-${destinationId}`);

    if (!fileInput.files.length) return;

    const file = fileInput.files[0];

    if (!file.type.startsWith('image/')) {
        alert(`Please upload an image file!`);
        return;
    }

    const fileExt = file.name.split('.').pop();
    const fileName = `${destinationId}_${Date.now()}.${fileExt}`;

    try {
        statusMessage.textContent = 'Uploading..';

        const { error: uploadError } = await supabase.storage
            .from('destinations')
            .upload(fileName, file, {
                cacheControl: '3600',
                upsert: false
            });

        if (uploadError){
            console.log(uploadError.message);
            throw uploadError;
        }

        const {data: urlData} = supabase.storage
            .from('destinations')
            .getPublicUrl(fileName);

        if (!urlData || !urlData.publicUrl) {
            throw new Error('Failed to get public URL');
        }

        const publicUrl = urlData.publicUrl;
        console.log("Attempting to update database row with ID:", destinationId);
        const { error: dbError } = await supabase
            .from('destinations')
            .update({ image_url: publicUrl })
            .eq('id', destinationId);

        if (dbError) throw dbError;

        imgElement.src = publicUrl + '?t=' + Date.now();
        statusMessage.textContent = 'Updated!';

        setTimeout(() => statusMessage.style.display = 'none', 1500);

    } catch (err) {
        console.error(err);
        statusMessage.textContent = 'Failed!';
        alert('Failed updating image: ' + err.message);
    }
}

window.generateWithAI = async function () {
  const name = document.getElementById('new-name').value;
  const country = document.getElementById('new-country').value;

  if (!name || !country) return alert(`Name and Country are required`);

  const btn = document.getElementById('ai-btn');
  btn.textContent = 'Generating..';
  btn.disabled = true;

  try {
      const description = await callAIGenerator(name,'Adventure', country);

      document.getElementById('new-desc').value = description;
  }catch(err) {
      alert('Failed to generate new name' + err.message);
  } finally {
      btn.textContent = 'Generate with AI (description)';
      btn.disabled = false;
  }
};

async function callAIGenerator(destinationName, category, country) {
    const FUNCTION_URL = `${SUPABASE_URL}/functions/v1/generate-desc`;
    try {
        const response = await fetch(FUNCTION_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'apikey': SUPABASE_KEY,
            },

            body: JSON.stringify({
                destinationName: destinationName,
                category: category,
                country: country,
            })
        });

        if (!response.ok) {
            const error = await response.text();
            console.error('Server Response: ', error);
            throw new Error(`HTTP Error ${response.status}: ${error}`);
        }

        const result = await response.json();
        if (!result.success) {
            throw new Error(result.error || 'AI Generator Error');
        }

        return result.description;
    }catch(err) {
        console.error('AI Call Failed: ' , err);
        alert('Failed AI Call: ' + err.message);
    }
}

loadDestinations();

// ==========================================
// TASK 3: REVIEWS & AI SUMMARIZATION
// ==========================================

const reviewsContainer = document.getElementById('reviews-container');

// 1. Load Reviews from the database
async function loadReviews() {
    try {
        // Fetch reviews from your Module 2 database table
        const { data, error } = await supabase
            .from('reviews')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        reviewsContainer.innerHTML = ''; // Clear loader

        if (!data || data.length === 0) {
            reviewsContainer.innerHTML = '<p>No reviews found.</p>';
            return;
        }

        data.forEach((review) => {
            const reviewCard = document.createElement('div');
            reviewCard.classList.add('card');
            
            // Build the review UI with the "Generate" button
            reviewCard.innerHTML = `
                <div class="info-container">
                    <p><strong>Review:</strong> ${review.comment}</p>
                    
                    <!-- Display existing summary if it exists, otherwise empty -->
                    <p style="color: #274a68; font-weight: bold;">
                        Summary: <span id="summary-${review.id}">${review.summary || 'None yet'}</span>
                    </p>
                </div>
                <div class="actions" style="margin-top: 10px;">
                    <button class="btn-edit" id="btn-ai-${review.id}" 
                        onclick="window.generateAISummary('${review.id}', '${review.comment.replace(/'/g, "\\'")}')">
                        Generate AI Summary
                    </button>
                </div>
            `;
            reviewsContainer.appendChild(reviewCard);
        });

    } catch (err) {
        reviewsContainer.innerHTML = `<p style="color: red">Error loading reviews: ${err.message}</p>`;
    }
}

// 2. The AI Trigger Function (Attached to window for module scope)
window.generateAISummary = async function (reviewId, reviewContent) {
    const btn = document.getElementById(`btn-ai-${reviewId}`);
    btn.textContent = 'Generating...';
    btn.disabled = true;

    try {
        // Call the Edge Function you created in Task 2
        const { data, error } = await supabase.functions.invoke('summarize-review', {
            body: { reviewText: reviewContent }
        });

        if (error) throw error;

        const aiSummary = data.result;

        // Update the database with the AI result
        const { error: updateError } = await supabase
            .from('reviews')
            .update({ summary: aiSummary })
            .eq('id', reviewId);

        if (updateError) throw updateError;

        // Update the UI
        document.getElementById(`summary-${reviewId}`).textContent = aiSummary;
        alert("Summary generated and saved!");

    } catch (err) {
        console.error("Error generating summary:", err);
        alert("Failed to generate AI summary: " + err.message);
    } finally {
        btn.textContent = 'Generate AI Summary';
        btn.disabled = false;
    }
};

// Initialize reviews when the page loads
loadReviews();